<script setup>

import Sidebar from '../components/Sidebar.vue'

</script>

<template>

  <div class="layout">

    <Sidebar />

    <div class="content">

      <router-view />

    </div>

  </div>

</template>

<style scoped>

.layout{

  display:flex;

  min-height:100vh;
}

.content{

  flex:1;

  background:#fafafa;
}

</style>
