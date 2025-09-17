<template>
  <nav class="bg-white shadow-lg">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <h1 class="text-xl font-bold text-orange-500">Employee Portal</h1>
        </div>
        <div class="flex items-center space-x-8">
          <router-link
            to="/"
            class="text-gray-700 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-orange-500': $route.path === '/' }"
          >
            Dashboard
          </router-link>
          <router-link
            to="/management"
            class="text-gray-700 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-orange-500': $route.path === '/management' }"
          >
            Task Management
          </router-link>
        </div>
      </div>
    </div>
  </nav>
  <main>
    <router-view />
  </main>
</template>

<script setup>
import { RouterLink, RouterView, useRoute } from "vue-router";
</script>
