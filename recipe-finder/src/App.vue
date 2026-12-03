<template>
  <nav />
  <main>

  <router-view/>

  </main>
</template>

<script>
  import nav from './components/nav.vue';
  export default {
    name: 'App',
    components:  {
      nav
    }
  };
</script>
