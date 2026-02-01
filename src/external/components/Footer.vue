<template>
  <footer class="bg-teal-600 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <!-- Company Info -->
        <div class="md:col-span-1">
          <h3 class="text-xl font-bold mb-4">Health Care</h3>
          <p class="text-teal-100 text-sm leading-relaxed">
            Somos una Clínica de Alta Especialidad Médica de Tercer Nivel.
            Nos sentimos orgullosos de ofrecer el Mejor Servicio y la Mejor Tecnología.
          </p>
          <div class="mt-4 flex justify-center">
            <router-link to="/login">
              <button class="bg-yellow-300 hover:bg-yellow-400 text-teal-900 font-bold py-2 px-6 rounded-full shadow transition">
                Unirse
              </button>
            </router-link>
          </div>
        </div>
        <!-- Footer Sections -->
        <div class="md:col-span-1">
          <h4 class="text-lg font-semibold mb-4">Servicios</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-yellow-300 text-sm transition-colors hover:text-white">Descripción general</a></li>
            <li><a href="#" class="text-teal-100 text-sm transition-colors hover:text-white">Especialidades</a></li>
            <li><a href="#" class="text-teal-100 text-sm transition-colors hover:text-white">Atención al paciente</a></li>
          </ul>
        </div>
        <div class="md:col-span-1">
          <h4 class="text-lg font-semibold mb-4">Recursos</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-teal-100 text-sm transition-colors hover:text-white">Blog</a></li>
            <li><a href="#" class="text-teal-100 text-sm transition-colors hover:text-white">Guías & Tutoriales</a></li>
            <li><a href="#" class="text-teal-100 text-sm transition-colors hover:text-white">Centro de ayuda</a></li>
          </ul>
        </div>
        <div class="md:col-span-1">
          <h4 class="text-lg font-semibold mb-4">Compañía</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-teal-100 text-sm transition-colors hover:text-white">Acerca de nosotros</a></li>
            <li><a href="#" class="text-teal-100 text-sm transition-colors hover:text-white">Carreras</a></li>
            <li><a href="#" class="text-teal-100 text-sm transition-colors hover:text-white">Infraestructura</a></li>
          </ul>
        </div>
      </div>
      <!-- Bottom Footer -->
      <div class="border-t border-teal-500 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="flex flex-wrap gap-6 text-sm text-teal-100 mb-4 md:mb-0">
            <a href="#" class="hover:text-white transition-colors">Términos & Condiciones</a>
            <a href="#" class="hover:text-white transition-colors">Seguridad</a>
            <a href="#" class="hover:text-white transition-colors">Estatus</a>
            <span>©2025 GrupoMedicoSanare LLC.</span>
          </div>
          <div class="flex space-x-4">
            <a href="#" class="text-teal-100 hover:text-white transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
<script setup>
// Componente Footer SOLID y reutilizable
</script>
