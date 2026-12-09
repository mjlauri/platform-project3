<template>
  <nav />
  <main>
    <router-view/>
  </main>
</template>

<script>
  import Nav from './components/NavBar.vue';
  export default {
    name: 'App',
    components:  {
      Nav
    }
  };
</script>
