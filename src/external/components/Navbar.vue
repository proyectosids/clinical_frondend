<template>
  <header class="bg-white shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <div class="flex-shrink-0 flex items-center">
            <router-link to="/" class="flex items-center gap-2">
              <img
                src="/src/assets/images/logo.jpg"
                alt="Logo"
                class="w-10 h-10 rounded-full object-cover cursor-pointer transition hover:scale-105"
              />
              <span
                class="ml-2 text-sm font-semibold text-gray-600 cursor-pointer"
                >HEALTHCARE</span
              >
            </router-link>
          </div>
        </div>
        <!-- Navigation -->
        <nav class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-1">
            <router-link
              to="/"
              class="px-6 py-2 rounded-md text-sm font-medium"
              exact-active-class="bg-teal-600 text-white"
              exact
              >Inicio</router-link
            >
            <router-link
              to="/servicios"
              class="px-6 py-2 rounded-md text-sm font-medium"
              active-class="bg-teal-600 text-white"
              >Servicios</router-link
            >
            <router-link
              to="/medicos"
              class="px-6 py-2 rounded-md text-sm font-medium"
              active-class="bg-teal-600 text-white"
              >Médicos</router-link
            >
            <router-link
              to="/contacto"
              class="px-6 py-2 rounded-md text-sm font-medium"
              active-class="bg-teal-600 text-white"
              >Contacto</router-link
            >
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>
<script setup>
// Componente Navbar SOLID y reutilizable
</script>
