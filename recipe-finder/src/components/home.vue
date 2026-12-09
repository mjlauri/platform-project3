<template>
  <div>
    <h1>Vite Recipe Finder</h1>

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