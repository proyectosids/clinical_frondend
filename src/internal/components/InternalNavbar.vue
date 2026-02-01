<template>
  <header>
    <div class="logo-container">
      <img
        src="/src/assets/images/logo.jpg"
        alt="Healthcare Logo"
        class="logo"
      />
      <div class="logo-text">Healthcare</div>
    </div>
    <div class="user-info">
      <PerfilUsuario />
    </div>
  </header>
</template>

<script>
import PerfilUsuario from "./PerfilUsuario.vue";

export default {
  name: "InternalNavbar",
  components: { PerfilUsuario },
};
</script>

<style scoped>
.logo-container {
  display: flex;
  align-items: center;
  gap: 10px; /* Más separación */
}
.logo {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.logo-text {
  font-size: 28px;
  font-weight: 700;
  color: #1c9a82;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 20px; /* Más separación */
}
.user-email {
  font-size: 12px;
  color: #6b7280;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 32px; /* Aumenta el padding lateral */
  margin-bottom: 30px;
  border-bottom: 1px solid #d1e7e3;
}
@media (max-width: 768px) {
  header {
    flex-direction: column;
    gap: 15px;
    text-align: center;
    padding: 15px 8px;
  }
  .user-info {
    justify-content: center;
  }
}
</style>
