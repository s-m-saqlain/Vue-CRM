<!-- <template>
  <div id="app" class="min-h-screen bg-gray-50">
    <EmployeeDashboard />
  </div>
</template>

<script setup>
import EmployeeDashboard from './components/EmployeeDashboard.vue'
</script> -->

<!-- <template> -->
<!-- <div id="app" class="min-h-screen bg-gray-50"> -->
<!-- Navigation Bar -->
<!-- <nav class="bg-white shadow-sm p-4">
      <div class="max-w-7xl mx-auto flex gap-4">
        <router-link
          to="/dashboard"
          class="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
          active-class="border-b-2 border-blue-500"
        >
          Employee Dashboard
        </router-link>
        <router-link
          to="/management"
          class="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
          active-class="border-b-2 border-blue-500"
        >
          Management Details
        </router-link>
      </div>
    </nav> -->
<!-- Route View -->
<!-- <router-view /> -->
<!-- </div> -->
<!-- </template>

<script setup>
import { RouterView } from "vue-router";
</script> -->

<!-- App.vue -->
<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { RouterView } from "vue-router";
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
