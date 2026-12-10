<template>
  <div>
    <h1>Vite Recipe Finder</h1>
    <h3>A recipebook website made with Vue/Vite! Search saved recipes in the search bar, add new ingredients to the database below, and store recipes by selecting required ingredients and adding the recipe name.</h3>
    <h3>Made with <3 by Mia Lauri & Carly McCorry @ Villanova CSC 2300</h3>

  </div>
  <div>
    <Ingredients />
    <Recipes />
  </div>
</template>

<script>
import Ingredients from './ingredients.vue';
import Recipes from './recipes.vue';

export default {
  name: 'Home',
  components: { Ingredients, Recipes }
};
</script>