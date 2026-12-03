import { createWebHistory, createRouter } from "vue-router";
import home from "./components/home.vue";
import ingredients from "./components/ingredients.vue";
import recipes from "./components/recipes.vue";
const history = createWebHistory();
const routes = [
  { path: "/home", component: home },
  { path: "/ingredients", component: ingredients },
  { path: "/recipes", component: recipes },
];
const router = createRouter({ history, routes });

export default router;