<template>
  <header class="header">
    <h1>Vite Recipe Finder</h1>
    <p>Search your saved recipes, add ingredients, and build new recipes from them.</p>
  </header>

  <main class="content">
    <section class="panel">
      <h2>Ingredients</h2>
      <Ingredients />
    </section>
    <section class="panel">
      <h2>Recipes</h2>
      <Recipes />
    </section>
  </main>

  <footer>Made with &lt;3 by Mia Lauri & Carly McCorry @ Villanova CSC 2053</footer>
  <footer>
    Modified from
    <a href="https://medium.com/weekly-webtips/lets-build-a-recipe-app-using-vue-3-andvite-6cbfb54cfca1" target="_blank" rel="noopener noreferrer">this recipe app tutorial</a>
    by Rogerio Amorim
  </footer>
</template>

<script>
import Ingredients from './ingredients.vue';
import Recipes from './recipes.vue';

export default {
  name: 'Home',
  components: { Ingredients, Recipes }
};
</script>