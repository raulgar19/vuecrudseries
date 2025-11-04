import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import CreatePersonaje from "./components/CreatePersonaje.vue";
import DetailsSerie from "./components/DetailsSerie.vue";
import ModificarPersonaje from "./components/ModificarPersonaje.vue";
import PersonajesSerie from "./components/PersonajesSerie.vue";

const routes = [
  { path: "/", component: HomeComponent },
  { path: "/detailsSerie/:id", component: DetailsSerie },
  { path: "/personajesSerie/:id", component: PersonajesSerie },
  { path: "/createPersonaje", component: CreatePersonaje },
  { path: "/modificarPersonajes", component: ModificarPersonaje },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});

export default router;
