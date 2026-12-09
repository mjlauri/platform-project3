<template>
  <section>
    <input type="text" v-model="data.filter" placeholder="Type something to filter the list" />
  </section>
  <section>
    <input type="text" v-model="data.newIngredient" placeholder="Title" />
    <button @click="add" :disabled="!data.newIngredient">Add</button>
  </section>
  <section>
    <template v-if="!ingredients.length">
      <h1>No ingredients found</h1>
    </template>
    <template v-else>
      <table>
        <thead>
          <tr>
            <th>Ingredient</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="ingredient in filteredIngredients" :key="ingredient.id">
            <td>{{ ingredient.name }}</td>
            <td>
              <button @click="update(ingredient)">Update</button>
              <button @click="remove(ingredient)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </template>
  </section>
</template>

<script>
import { reactive, computed } from "vue";
import { useStore } from "../store";

export default {
  setup() {
    const store = useStore();
    const ingredients = store.ingredients;
    const data = reactive({ filter: "", newIngredient: "" });

    const filteredIngredients = computed(() =>
      ingredients.value.filter(
        i => !data.filter || i.name.toLowerCase().includes(data.filter.toLowerCase())
      )
    );

    const add = () => {
      const name = data.newIngredient.trim();
      if (!name || ingredients.value.some(i => i.name === name)) return;
      store.addIngredient(name);
      data.newIngredient = "";
    };
    const update = ingredient => {
      data.newIngredient = ingredient.name;
      remove(ingredient);
    };
    const remove = ingredient => store.removeIngredient(ingredient);

    return { ingredients, filteredIngredients, data, add, update, remove };
  }
};
</script>