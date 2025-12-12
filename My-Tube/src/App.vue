<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid">
      <RouterLink class="navbar-brand" to="/">MyTube</RouterLink>
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink class="nav-link" :to="{name:'home'}">Home</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" :to="{name:'search', params:{id}}">Search</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" :to="{name:'later'}">Later</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
<RouterView />
</template>



  <script setup>
    import { RouterLink } from 'vue-router'
  </script>

<style scoped>
</style>
