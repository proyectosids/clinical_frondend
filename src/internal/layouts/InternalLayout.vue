<template>
  <div class="internal-layout">
    <Sidebar />
    <div class="main-content">
      <InternalNavbar :user="user" />
      <router-view />
    </div>
  </div>
</template>

<script>
import Sidebar from '../components/sidebar.vue';
import InternalNavbar from '../components/InternalNavbar.vue';

export default {
  name: 'InternalLayout',
  components: { Sidebar, InternalNavbar },
  data() {
    return {
      // Aquí deberías obtener el usuario autenticado real
      user: {
        name: 'Juan Carlos Moscoso Ramírez',
        email: 'juancarlos.moscoso@healthcare.com',
        phone: '89-255-48-22',
        specialty: 'Cirujano Cardiologo',
        edad: 30,
      },
    };
  },
};
</script>

<style scoped>
.internal-layout {
  display: flex;
  min-height: 100vh;
  background: #f0f7f6;
}
.main-content {
  flex: 1;
  padding-left: 5%;
  /*padding: 0 0 0 0;*/
  min-width: 0;
}
</style>
