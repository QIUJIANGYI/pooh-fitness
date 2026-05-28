<script setup>

import Sidebar from './components/Sidebar.vue'

</script>

<template>

  <div class="app-layout">

    <Sidebar />

    <main class="main-content">

      <router-view />

    </main>

  </div>

</template>

<style>

*{
  margin:0;
  padding:0;
  box-sizing:border-box;
}

body{

  font-family:
    Inter,
    Arial,
    sans-serif;

  background:#f7f7f7;

  color:#111;

}

#app{

  width:100%;
  min-height:100vh;

}

.app-layout{

  display:flex;

  width:100%;
  min-height:100vh;

}

.main-content{

  flex:1;

  overflow-x:hidden;

}

button,
input,
select{

  font-family:inherit;

}

</style>
