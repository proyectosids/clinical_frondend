import { createRouter, createWebHistory } from "vue-router";

import ExternalLayout from "../external/layouts/ExternalLayout.vue";
import HomeView from "../external/pages/HomeView.vue";
import ServiciosView from "../external/pages/ServiciosView.vue";
import ContactoView from "../external/pages/ContactoView.vue";
import MedicosView from "../external/pages/MedicosView.vue";
import LoginView from "../external/pages/LoginView.vue";
import HomeCitasView from "../internal/pages/HomeCitasView.vue";
import InternalLayout from "../internal/layouts/InternalLayout.vue";
import ExpedientesView from "../internal/pages/ExpedientesView.vue";
import HistoriaClinicaView from "../internal/pages/HistoriaClinicaView.vue";
import ExamenesClinicosView from "../internal/pages/ExamenesClinicosView.vue";
import RecetasView from "../internal/pages/RecetasView.vue";

const routes = [
  {
    path: "/",
    component: ExternalLayout,
    children: [
      { path: "", name: "Home", component: HomeView },
      { path: "servicios", name: "Servicios", component: ServiciosView },
      { path: "medicos", name: "Medicos", component: MedicosView },
      { path: "contacto", name: "Contacto", component: ContactoView },
    ],
  },
  { path: "/login", name: "Login", component: LoginView },
  {
    path: "/registro",
    name: "Registro",
    component: () => import("../external/pages/auth/RegistroView.vue"),
  },
  {
    path: "/recuperar",
    name: "Recuperar",
    component: () => import("../external/pages/auth/RecuperarView.vue"),
  },
  {
    path: "/reset-password",
    name: "ResetPassword",
    component: () => import("../external/pages/auth/ResetPasswordView.vue"),
  },
  {
    path: "/internal",
    component: InternalLayout,
    children: [
      { path: "", name: "HomeCitas", component: HomeCitasView },
      { path: "expedientes", name: "Expedientes", component: ExpedientesView },
      {
        path: "historia-clinica",
        name: "HistoriaClinica",
        component: HistoriaClinicaView,
      },
      {
        path: "examenes-clinicos",
        name: "ExamenesClinicos",
        component: ExamenesClinicosView,
      },
      {
        path: "recetas",
        name: "Recetas",
        component: RecetasView,
      },
      {
        path: "configuracion",
        name: "Configuracion",
        component: () => import("../internal/pages/Configuracion.vue"),
      },
      {
        path: "cobros",
        name: "Cobros",
        component: () => import("../internal/pages/CobrosView.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
