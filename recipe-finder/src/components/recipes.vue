<template>
  <section>
    <input type="text" v-model="data.filter" placeholder="Search Recipes" />
  </section>

  <section>
    <input type="text" v-model="data.newRecipe.name" placeholder="Add New Recipe" />
    <br />
    <select v-model="data.newIngredient">
      <option value="">Choose an ingredient</option>
      <option
        v-for="ingredient in data.ingredients"
        :key="ingredient.id"
        :value="ingredient.id"
      >{{ ingredient.name }}</option>
    </select>
    <button
      @click="addIngredient(data.newIngredient)"
      :disabled="!data.newIngredient"
    >Add Ingredient</button>

    <table v-if="data.newRecipe.ingredients.length">
      <thead>
        <tr>
          <th>Ingredient Name</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="ingredient in data.newRecipe.ingredients" :key="ingredient.id">
          <td>{{ ingredient.name }}</td>
          <td>
            <button @click="removeIngredient(ingredient)">Remove</button>
          </td>
        </tr>
      </tbody>
    </table>
    <br />
    <button @click="add(data.newRecipe)" :disabled="!canAddRecipe">Add Recipe</button>
  </section>

  <section>
    <h3 v-if="!filteredRecipes.length">No recipes found</h3>
    <div v-else class="cards">
      <details v-for="recipe in filteredRecipes" :key="recipe.id" class="card">
        <summary>{{ recipe.name }}</summary>
        <ul>
          <li v-for="ingredient in recipe.ingredients" :key="ingredient.id">
            {{ ingredient.name }}
          </li>
        </ul>
        <button @click="update(recipe)">Update</button>
        <button @click="remove(recipe)">Delete</button>
      </details>
    </div>
  </section>
</template>

<script>
import { reactive, computed, watch } from "vue";
import { useStore } from "../store";

export default {
  setup() {
    const store = useStore();
    const data = reactive({
      ingredients: store.ingredients,
      recipes: store.recipes,
      filter: "",
      newRecipe: { name: "", ingredients: [] },
      newIngredient: ""
    });

    // Clean out ingredients that have been deleted
    watch(
      () => data.ingredients.map(i => i && i.id),
      ids => {
        const exists = i => i && ids.includes(i.id);

        data.newRecipe.ingredients = data.newRecipe.ingredients.filter(exists);
        data.recipes.forEach(recipe => {
          recipe.ingredients = recipe.ingredients.filter(exists);
        });
        if (!ids.includes(data.newIngredient)) data.newIngredient = "";
      },
      { immediate: true }
    );

    const filteredRecipes = computed(() => {
      const f = data.filter.toLowerCase();
      return data.recipes.filter(
        recipe =>
          !f ||
          recipe.name.toLowerCase().includes(f) ||
          recipe.ingredients.some(i => i.name.toLowerCase().includes(f))
      );
    });

    const canAddRecipe = computed(
      () => data.newRecipe.name && data.newRecipe.ingredients.length
    );

    const add = recipe => {
      store.addRecipe(recipe);
      data.newRecipe = { name: "", ingredients: [] };
      data.newIngredient = "";
    };
    const remove = recipe => store.removeRecipe(recipe);
    const update = recipe => {
      data.newRecipe = { ...recipe };
      remove(recipe);
    };

    const addIngredient = id => {
      if (data.newRecipe.ingredients.some(i => i.id === id)) return;
      data.newRecipe.ingredients = [
        ...data.newRecipe.ingredients,
        data.ingredients.find(i => i.id === id)
      ];
    };
    const removeIngredient = ingredient => {
      data.newRecipe.ingredients = data.newRecipe.ingredients.filter(
        i => i.id !== ingredient.id
      );
    };

    return {
      data,
      filteredRecipes,
      canAddRecipe,
      add,
      update,
      remove,
      addIngredient,
      removeIngredient
    };
  }
};
</script>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  align-items: start;
  gap: 1rem;
  margin-top: 1.5rem;
}
.card {
  background: #fff8ef;
  border: 1px solid #b7c4b0;
  border-radius: 10px;
  padding: 1rem;
  text-align: left;
}
summary {
  cursor: pointer;
  font-weight: bold;
}
</style>