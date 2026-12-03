import { createWebHistory, createRouter } from "vue-router";
import home from "./components/home.vue";
import ingredients from "./components/ingredients.vue";
import recipes from "./components/recipes.vue";
const history = createWebHistory();
const routes = [
  { path: "/", component: Home },
  { path: "/ingredients", component: Ingredients },
  { path: "/recipes", component: Recipes },
];
const router = createRouter({ history, routes });

export default router;